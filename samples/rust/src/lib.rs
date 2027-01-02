use smallvec::SmallVec;

pub fn total(values: &[u32]) -> u32 {
    let kept: SmallVec<[u32; 4]> = values.iter().copied().collect();
    kept.iter().sum()
}

#[cfg(test)]
mod tests {
    #[test]
    fn adds_up() {
        assert_eq!(super::total(&[1, 2, 3]), 6);
    }
}
